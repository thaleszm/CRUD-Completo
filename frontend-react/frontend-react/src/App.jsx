import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [users, setUsers] = useState([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [editingId, setEditingId] = useState(null);

  // LISTAR USUÁRIOS
  async function loadUsers() {
    try {
      const response = await axios.get(
        "http://localhost:3001/users"
      );

      setUsers(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  // CRIAR USUÁRIO
  async function createUser() {
    if (!name || !email) {
      alert("Preencha todos os campos");
      return;
    }

    try {
      await axios.post(
        "http://localhost:3001/users",
        {
          name,
          email
        }
      );

      clearForm();
      loadUsers();

    } catch (error) {
      console.log(error);
    }
  }

  // DELETAR USUÁRIO
  async function deleteUser(id) {

    const confirmDelete = confirm(
      "Deseja realmente excluir?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `http://localhost:3001/users/${id}`
      );

      loadUsers();

    } catch (error) {
      console.log(error);
    }
  }

  // EDITAR
  function editUser(user) {
    setEditingId(user.id);

    setName(user.name);
    setEmail(user.email);
  }

  // ATUALIZAR
  async function updateUser() {

    if (!name || !email) {
      alert("Preencha todos os campos");
      return;
    }

    try {

      await axios.put(
        `http://localhost:3001/users/${editingId}`,
        {
          name,
          email
        }
      );

      clearForm();

      loadUsers();

    } catch (error) {
      console.log(error);
    }
  }

  // LIMPAR FORMULÁRIO
  function clearForm() {
    setName("");
    setEmail("");
    setEditingId(null);
  }

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <div className="container">

      <h1>CRUD COMPLETO</h1>

      <div className="form">

        <input
          type="text"
          placeholder="Nome"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {
          editingId ? (
            <button
              className="update"
              onClick={updateUser}
            >
              Atualizar
            </button>
          ) : (
            <button
              className="create"
              onClick={createUser}
            >
              Adicionar
            </button>
          )
        }

        {
          editingId && (
            <button
              className="cancel"
              onClick={clearForm}
            >
              Cancelar
            </button>
          )
        }

      </div>

      <div className="users">

        {
          users.map(user => (

            <div
              className="card"
              key={user.id}
            >

              <h3>{user.name}</h3>

              <p>{user.email}</p>

              <div className="actions">

                <button
                  className="edit"
                  onClick={() => editUser(user)}
                >
                  Editar
                </button>

                <button
                  className="delete"
                  onClick={() => deleteUser(user.id)}
                >
                  Excluir
                </button>

              </div>

            </div>

          ))
        }

      </div>

    </div>
  );
}

export default App;