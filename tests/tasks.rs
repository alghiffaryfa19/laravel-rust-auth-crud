use app::models::{Task, TaskStatus, User};
use laravel::testing::prelude::*;

#[laravel::test]
async fn guests_cannot_access_tasks(app: Application) {
    app.get("/tasks").await.assert_redirect_to("/login");
    app.post("/tasks")
        .form([("title", "Blocked")])
        .await
        .assert_redirect_to("/login");
}

#[laravel::test]
async fn users_can_list_only_their_own_tasks(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;
    let other = User::factory().create().await?;

    Task::factory().for_(Task::user, &user).count(2).create().await?;
    Task::factory().for_(Task::user, &other).count(3).create().await?;

    app.get("/tasks")
        .acting_as(&user)
        .await
        .assert_ok()
        .assert_inertia()
        .component("Tasks/Index")
        .has_count("tasks", 2);

    Ok(())
}

#[laravel::test]
async fn users_can_create_a_task(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    app.post("/tasks")
        .acting_as(&user)
        .form([
            ("title", "Build CRUD"),
            ("description", "Implement auth, dashboard, and tasks CRUD."),
            ("status", "in_progress"),
        ])
        .await
        .assert_redirect_to("/tasks");

    app.assert_database_has(
        "tasks",
        json!({
            "user_id": user.id,
            "title": "Build CRUD",
            "status": "in_progress",
        }),
    )
    .await;

    Ok(())
}

#[laravel::test]
async fn creating_a_task_requires_a_title(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    app.post("/tasks")
        .acting_as(&user)
        .form([("title", ""), ("status", "pending")])
        .await
        .assert_invalid(&["title"]);

    Ok(())
}

#[laravel::test]
async fn users_can_view_update_and_delete_their_own_task(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;
    let task = Task::factory().for_(Task::user, &user).create().await?;

    app.get(format!("/tasks/{}", task.id))
        .acting_as(&user)
        .await
        .assert_ok()
        .assert_inertia()
        .component("Tasks/Show");

    app.put(format!("/tasks/{}", task.id))
        .acting_as(&user)
        .form([
            ("title", "Updated Task Title"),
            ("description", "Updated description"),
            ("status", "completed"),
        ])
        .await
        .assert_redirect_to("/tasks");

    let updated = Task::find_or_fail(task.id).await?;
    assert_eq!(updated.title, "Updated Task Title");
    assert_eq!(updated.status, TaskStatus::Completed);

    app.delete(format!("/tasks/{}", task.id))
        .acting_as(&user)
        .await
        .assert_redirect_to("/tasks");

    app.assert_model_missing(&task).await;

    Ok(())
}

#[laravel::test]
async fn users_cannot_access_another_users_task(app: Application) -> laravel::Result<()> {
    let owner = User::factory().create().await?;
    let intruder = User::factory().create().await?;
    let task = Task::factory().for_(Task::user, &owner).create().await?;

    app.get(format!("/tasks/{}", task.id))
        .acting_as(&intruder)
        .await
        .assert_not_found();

    app.put(format!("/tasks/{}", task.id))
        .acting_as(&intruder)
        .form([("title", "Hijacked"), ("status", "completed")])
        .await
        .assert_not_found();

    app.delete(format!("/tasks/{}", task.id))
        .acting_as(&intruder)
        .await
        .assert_not_found();

    app.assert_model_exists(&task).await;

    Ok(())
}
