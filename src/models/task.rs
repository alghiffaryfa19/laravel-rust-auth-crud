use laravel::auth::{Access, policy};
use laravel::model::{BelongsTo, Faker, IntoCreate, create, factory, model};
use laravel::prelude::*;
use laravel::time::Timestamp;
use serde::{Deserialize, Serialize};

use crate::models::User;

#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum TaskStatus {
    Pending,
    InProgress,
    Completed,
}

#[model]
pub struct Task {
    pub id: u64,
    pub user_id: u64,
    pub title: String,
    pub description: Option<String>,
    #[default]
    pub status: TaskStatus,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[belongs_to]
    pub user: BelongsTo<User>,
}

pub struct TaskPolicy;

#[policy]
impl TaskPolicy {
    pub fn view(user: &User, task: &Task) -> Access {
        Self::owns(user, task)
    }

    pub fn update(user: &User, task: &Task) -> Access {
        Self::owns(user, task)
    }

    pub fn delete(user: &User, task: &Task) -> Access {
        Self::owns(user, task)
    }
}

impl TaskPolicy {
    fn owns(user: &User, task: &Task) -> Access {
        if user.id == task.user_id {
            Access::allow()
        } else {
            Access::deny_as_not_found()
        }
    }
}

#[factory(Task)]
pub struct TaskFactory;

impl TaskFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<Task> {
        create!(Task {
            user: User::factory(),
            title: fake.sentence(),
            description: Some(fake.paragraph()),
            status: TaskStatus::Pending,
        })
    }

    pub fn in_progress(self) -> Self {
        self.state(|task, _| task.status(TaskStatus::InProgress))
    }

    pub fn completed(self) -> Self {
        self.state(|task, _| task.status(TaskStatus::Completed))
    }
}
