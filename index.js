const express = require('express');
const fs = require('fs');
const app = express();

app.use(express.json());
app.use(express.urlencoded({extended:true})); // Middleware to parse JSON bodies

app.get('/', (request, response) => {
    return response.send('Hello, World!')
});

app.get('/todos', 
(request, response) => {
    const showPending = request.query.showPending;
    fs.readFile('./store/todos.json', 'utf8', (err, data) => {
        if (err) {
            return response.status(500).send('Error reading file');
        }
        try {
            const todos = JSON.parse(data);

            if (showPending === '1') {
                return response.json({
                    todos: todos.filter(t => t.complete === false)
                });
            } else {
                return response.json({ todos });
            }
            // return response.json(todos);
        } catch (parseError) {
            return response.status(500).send('Error parsing JSON');
        }
    });
}
)

app.put('/todos/:id/complete',(request, response) => {
    const id = request.params.id;

    const findTodoById = (todos, id) => {
        for(let i = 0; i < todos.length; i++) {
            if (todos[i].id === parseInt(id)) {
                return i;
            }
        }
        return -1;
    }

    fs.readFile('./store/todos.json', 'utf8', (err, data) => {
        if (err) {
            return response.status(500).send('Error reading file');
        }
        try {
            let todos = JSON.parse(data);
            const todoIndex = findTodoById(todos, id);
            if (todoIndex === -1) {
                return response.status(404).send('Todo not found');
            }
            todos[todoIndex].complete = true;

            fs.writeFile('./store/todos.json', JSON.stringify(todos), () => {
                return response.json({'status': 'ok'},todos[todoIndex]);
            });
            return response.json(todos[todoIndex]);
            // const todo = todos.find(t => t.id === parseInt(todoId));
            // if (!todo) {
            //     return response.status(404).send('Todo not found');
            // }
            // todo.completed = true;
            // fs.writeFile('./store/todos.json', JSON.stringify(todos, null, 2), (writeErr) => {
            //     if (writeErr) {
            //         return response.status(500).send('Error writing file');
            //     }
            //     return response.json(todo);
            // });
        } catch (parseError) {
            return response.status(500).send('Error parsing JSON');
        }
    });
})

app.post('/todos', (request, response) => {
    if(!request.body.name) {
        return response.status(400).send('Todo name is required');
    }

    fs.readFile('./store/todos.json', 'utf8', (err, data) => {
        if(err) {
            return response.status(500).send('Error reading file');
        }
        const todos = JSON.parse(data);
        const maxId = todos.reduce((max, todo) => Math.max(max, todo.id), 0);

        todos.push({
            id: maxId + 1,
            name: request.body.name,
            complete: false
        });
        const newTodo = todos[todos.length - 1];
            // ...write todos to file...
            fs.writeFile('./store/todos.json', JSON.stringify(todos), () => {
                return response.json({ status: 'ok', todo: newTodo });
            });
    })
});


app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
})