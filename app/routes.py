# app/routes.py

from flask import render_template, redirect, url_for

def configure_routes(app):
    @app.route("/")
    def index():
        # Dynamic content or database queries can go here
        return render_template("index.html", title="Welcome")

    @app.route("/dash")
    def dash():
        # This redirects to the Dash app at its route
        return redirect("/dash/")