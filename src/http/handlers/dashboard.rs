use laravel::auth::Authenticated;
use laravel::inertia::{self, Page, props};
use serde::Serialize;

use crate::models::{Task, TaskStatus, User};

#[derive(Serialize)]
struct DashboardStats {
    total: u64,
    pending: u64,
    in_progress: u64,
    completed: u64,
}

#[laravel::auth::page(home)]
pub async fn show(Authenticated(user): Authenticated<User>) -> laravel::Result<Page> {
    let total = Task::query().filter(Task::user_id.eq(user.id)).count().await?;
    let pending = Task::query()
        .filter(Task::user_id.eq(user.id) & Task::status.eq(TaskStatus::Pending))
        .count()
        .await?;
    let in_progress = Task::query()
        .filter(Task::user_id.eq(user.id) & Task::status.eq(TaskStatus::InProgress))
        .count()
        .await?;
    let completed = Task::query()
        .filter(Task::user_id.eq(user.id) & Task::status.eq(TaskStatus::Completed))
        .count()
        .await?;

    let recent_tasks = Task::query()
        .filter(Task::user_id.eq(user.id))
        .order_by(Task::created_at.desc())
        .order_by(Task::id.desc())
        .limit(5)
        .get()
        .await?;

    let stats = DashboardStats {
        total,
        pending,
        in_progress,
        completed,
    };

    Ok(inertia::render(
        "Dashboard",
        props! {
            stats,
            recentTasks => recent_tasks,
        },
    ))
}
