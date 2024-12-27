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
        return render_template("notebook.html")
    
    @app.route('/api/hello', methods=['GET'])
    def hello():
        return jsonify({'message': 'Hello from the backend!'})