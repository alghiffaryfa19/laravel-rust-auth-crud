use app::models::User;
use laravel::model::create;
use laravel::testing::prelude::*;

#[laravel::test]
async fn guests_can_view_login_and_register_pages(app: Application) {
    app.get("/login")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Auth/Login");

    app.get("/register")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Auth/Register");
}

#[laravel::test]
async fn users_can_register_and_are_redirected_to_dashboard(app: Application) -> laravel::Result<()> {
    let response = app
        .post("/register")
        .form([
            ("name", "Fauzan"),
            ("email", "Fauzan@Example.com"),
            ("password", "secret1234"),
            ("password_confirmation", "secret1234"),
        ])
        .await;

    response.assert_redirect_to("/dashboard").assert_authenticated();

    app.assert_database_has(
        "users",
        json!({
            "name": "Fauzan",
            "email": "fauzan@example.com",
        }),
    )
    .await;

    Ok(())
}

#[laravel::test]
async fn registration_rejects_duplicate_email(app: Application) -> laravel::Result<()> {
    let existing = User::factory().create().await?;

    app.post("/register")
        .form([
            ("name", "Another User"),
            ("email", existing.email.as_str()),
            ("password", "secret1234"),
            ("password_confirmation", "secret1234"),
        ])
        .await
        .assert_invalid(&["email"])
        .assert_guest();

    Ok(())
}

#[laravel::test]
async fn users_can_log_in_and_log_out(app: Application) -> laravel::Result<()> {
    let user = create!(User::factory() { password: "secret1234" }).await?;

    let login_response = app
        .post("/login")
        .form([("email", user.email.as_str()), ("password", "secret1234")])
        .await;

    login_response
        .assert_redirect_to("/dashboard")
        .assert_authenticated_as(&user);

    app.get("/dashboard")
        .with_cookies_from(&login_response)
        .await
        .assert_ok()
        .assert_inertia()
        .component("Dashboard");

    let logout_response = app.post("/logout").with_cookies_from(&login_response).await;

    logout_response.assert_redirect_to("/").assert_guest();

    Ok(())
}

#[laravel::test]
async fn login_rejects_wrong_password(app: Application) -> laravel::Result<()> {
    let user = create!(User::factory() { password: "secret1234" }).await?;

    app.post("/login")
        .form([("email", user.email.as_str()), ("password", "wrong-password")])
        .await
        .assert_invalid(&["email"])
        .assert_guest();

    Ok(())
}

#[laravel::test]
async fn guests_are_redirected_from_dashboard_to_login(app: Application) {
    app.get("/dashboard").await.assert_redirect_to("/login");
}

#[laravel::test]
async fn authenticated_users_are_redirected_from_login_to_dashboard(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    app.get("/login")
        .acting_as(&user)
        .await
        .assert_redirect_to("/dashboard");

    Ok(())
}
