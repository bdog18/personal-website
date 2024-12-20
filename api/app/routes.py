# app/routes.py

from flask import render_template, redirect, request, jsonify
from IPython import get_ipython
from nbconvert import HTMLExporter
import nbformat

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


    @app.route("/execute_notebook_cell", methods=["POST"])
    def execute_notebook_cell():
        cell_index = int(request.form["cell_index"])  # The index of the cell to execute
        
        with open("notebook.ipynb", "r") as f:
            notebook_content = nbformat.read(f, as_version=4)
        
        # Extract the code from the specific cell
        cell_code = notebook_content.cells[cell_index].source
        
        # Execute the code in the IPython shell
        ipython = get_ipython()
        if ipython is None:
            return jsonify({"error": "IPython not available."})
        
        try:
            exec_result = ipython.run_cell(cell_code)
            result = exec_result.result
            return jsonify({"output": str(result)})
        except Exception as e:
            return jsonify({"error": str(e)})