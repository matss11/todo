from flask import Flask, jsonify, request
from flask_cors import CORS

from database.models import *
from database.db import db, get_session

app = Flask(__name__)
app.secret_key = '1234'
CORS(app)

@app.route('/api/tasks')
def tasks():
    try:
        with get_session() as session_db:
            tarefas = session_db.query(Task).all()
            tarefas = [
                {'id': task.id, 'title': task.title, 'description': task.description, 'isCompleted': task.is_completed} for task in tarefas
            ]
    except:
        pass
    return jsonify(tarefas)


@app.route('/api/add-task', methods=['POST'])
def add_task():
    dados = request.get_json()
    title = dados.get('title')
    description = dados.get('description')
    is_completed = dados.get('isCompleted')

    nova_tarefa = Task(title=title, description=description, is_completed=is_completed)
    try:
        with get_session() as session_db:
            session_db.add(nova_tarefa)
            session_db.flush()
    except:
        pass

    return jsonify({'id': nova_tarefa.id, 'title': nova_tarefa.title, 'description': nova_tarefa.description, 'isCompleted': nova_tarefa.is_completed})

@app.route('/api/delete-task/<int:task_id>', methods=['DELETE'])
def delete_task(task_id):
    try:
        with get_session() as session_db:
            tarefa = session_db.query(Task).filter_by(id=task_id).first()
            if not tarefa:
                return jsonify({"error": "Task não encontrada"}), 404
            session_db.delete(tarefa)
    except:
        return jsonify({"error": "Task não encontrada"}), 404

    return "", 204


@app.route('/api/complete-task/<int:task_id>', methods=['POST'])
def complete_task(task_id):
    try:
        with get_session() as session_db:
            tarefa = session_db.query(Task).filter_by(id=task_id).first()
            if not tarefa:
                return jsonify({"error": "Task não encontrada"}), 404
            tarefa.is_completed = not tarefa.is_completed
    except:
        return jsonify({"error": "Task não encontrada"}), 404

    return "", 204

if __name__ == '__main__':
    Base.metadata.create_all(bind=db)
    app.run(debug=True)