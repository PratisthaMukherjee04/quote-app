import { useEffect, useState } from "react";
import "../styles/dashboard.css";
import { toast } from "react-toastify";

import {
  getQuotes,
  createQuote,
  deleteQuote,
  updateQuote
} from "../services/quoteService";

import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import QuoteForm from "../components/QuoteForm";
import QuoteCard from "../components/QuoteCard";

function Dashboard() {

  const navigate = useNavigate();

  const [quotes, setQuotes] = useState([]);

  const [formData, setFormData] = useState({
    text: "",
    author: ""
  });
  
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const token = localStorage.getItem("token");


  // PROTECTED ROUTE
  useEffect(() => {

    if (!token) {
      navigate("/login");
      return;
    }

    fetchQuotes();

  }, [token]);

  // FETCH QUOTES
  const fetchQuotes = async () => {
    try {

      const response = await getQuotes();
      console.log(response.data);
      console.log(quotes);

      setQuotes(response.data);

    } catch (error) {

      console.log(error);

    }
  };


  // HANDLE INPUT
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };


  // CREATE QUOTE
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      if (editingId) {

        await updateQuote(
          editingId,
          formData,
          token
        );

        toast.info("📝 Quote updated!");

        setEditingId(null);

      } else {

        await createQuote(
          formData,
          token
        );

        toast.success("✨ Quote added!");

      }

      setFormData({
        text: "",
        author: ""
      });

      fetchQuotes();

    } catch (error) {

      console.log(error);

    }
  };

  // DELETE QUOTE
  const handleDelete = async (id) => {

    try {

      await deleteQuote(id, token);

      fetchQuotes();

      toast.error("🗑️ Quote deleted!");

    } catch (error) {

      console.log(error);

    }
  };

  // HANDLE EDIT QUOTE
  const handleEdit = (quote) => {

    setFormData({
      text: quote.text,
      author: quote.author
    });

    setEditingId(quote._id);

  };


  // LOGOUT
  const handleLogout = () => {

    localStorage.removeItem("token");

    navigate("/");

  };

  const filteredQuotes = quotes.filter((quote) =>
    (quote.text || "")
      .toLowerCase()
      .includes(searchTerm.toLowerCase()) ||

    (quote.author || "")
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
  <div>

    <Navbar handleLogout={handleLogout} />

    <div className="dashboard-container">

      <h1 className="dashboard-title">
        Quotes Dashboard
      </h1>
      <input
        className="search-input"
        type="text"
        placeholder="🔎 Search by quote or author..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <br /><br />

    <QuoteForm
      formData={formData}
      handleChange={handleChange}
      handleSubmit={handleSubmit}
    />


    <div className="quotes-list">

      {filteredQuotes.map((quote, index) => (

        <QuoteCard
          key={quote._id}
          quote={quote}
          handleDelete={handleDelete}
          handleEdit={handleEdit}
          glowClass={
            [
              "glow-purple",
              "glow-blue",
              "glow-pink",
              "glow-cyan"
            ][index % 4]
          }
        />

      ))}

    </div>
    </div>
  </div>
  );
}

export default Dashboard;