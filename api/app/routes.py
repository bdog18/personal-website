# app/routes.py

from flask import render_template, redirect, request, jsonify

def configure_routes(app):
    @app.route("/")
    def index():
        # Dynamic content or database queries can go here
        return render_template("index.html", title="Welcome")

    @app.route("/dash")
    def dash():
        # This redirects to the Dash app at its route
        return redirect("/dash/")
    
    @app.route("/notebook")
    def notebook():
        # with open("notebooks/notebook1.ipynb", "r") as f:
        #     notebook_content = nbformat.read(f, as_version=4)
            
        # html_exporter = HTMLExporter()
        # body, resources = html_exporter.from_notebook_node(notebook_content)
        return render_template("notebook.html")