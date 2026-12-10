use laravel::auth::Authenticated;
use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;

use crate::models::{Task, TaskPolicy, TaskStatus, User};

#[laravel::query]
pub struct TaskFilters {
    pub status: Option<TaskStatus>,
}

#[laravel::input(fills = Task)]
#[validate(authenticated)]
pub struct StoreTask {
    #[validate(required, max_length(255))]
    pub title: String,
    #[validate(max_length(2000))]
    pub description: Option<String>,
    #[serde(default = "default_status")]
    pub status: TaskStatus,
}

#[laravel::input(fills = Task)]
#[validate(authenticated)]
pub struct UpdateTask {
    #[validate(required, max_length(255))]
    pub title: String,
    #[validate(max_length(2000))]
    pub description: Option<String>,
    pub status: TaskStatus,
}

fn default_status() -> TaskStatus {
    TaskStatus::Pending
}

pub async fn index(
    Authenticated(user): Authenticated<User>,
    Query(filters): Query<TaskFilters>,
) -> laravel::Result<Page> {
    let mut query = Task::query().filter(Task::user_id.eq(user.id));

    if let Some(status) = filters.status {
        query = query.filter(Task::status.eq(status));
    }

    let tasks = query
        .order_by(Task::created_at.desc())
        .order_by(Task::id.desc())
        .get()
        .await?;

    Ok(inertia::render(
        "Tasks/Index",
        props! {
            tasks,
            activeStatus => filters.status,
        },
    ))
}

pub async fn create() -> Page {
    inertia::render("Tasks/Create", ())
}

pub async fn store(
    Authenticated(user): Authenticated<User>,
    Valid(input): Valid<StoreTask>,
) -> laravel::Result<Redirect> {
    create!(Task { user: &user, ..input }).await?;

    inertia::flash("toast", "Task created.")?;

    Ok(redirect!(index))
}

pub async fn show(Authenticated(user): Authenticated<User>, task: Task) -> laravel::Result<Page> {
    user.authorize(TaskPolicy::view, &task).await?;

    Ok(inertia::render("Tasks/Show", props! { task }))
}

pub async fn edit(Authenticated(user): Authenticated<User>, task: Task) -> laravel::Result<Page> {
    user.authorize(TaskPolicy::update, &task).await?;

    Ok(inertia::render("Tasks/Edit", props! { task }))
}

pub async fn update(
    Authenticated(user): Authenticated<User>,
    mut task: Task,
    Valid(input): Valid<UpdateTask>,
) -> laravel::Result<Redirect> {
    user.authorize(TaskPolicy::update, &task).await?;

    update!(task { ..input }).await?;

    inertia::flash("toast", "Task updated.")?;

    Ok(redirect!(index))
}

pub async fn destroy(Authenticated(user): Authenticated<User>, task: Task) -> laravel::Result<Redirect> {
    user.authorize(TaskPolicy::delete, &task).await?;

    task.delete().await?;

    inertia::flash("toast", "Task deleted.")?;

    Ok(redirect!(index))
}
