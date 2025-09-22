// src/pages/LostItems.js
import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Alert, Spinner, Form, InputGroup, Button } from "react-bootstrap";
import { Search } from "react-bootstrap-icons";

const LostItems = () => {
  const [lostItems, setLostItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const reports = JSON.parse(localStorage.getItem("myReports")) || [];
    const lost = reports.filter((report) => report.type === "Lost");
    setLostItems(lost);
    setLoading(false);
  }, []);

  // Filter items by search term
  const filteredItems = lostItems.filter((item) => {
    const search = searchTerm.toLowerCase();
    return (
      item.itemName.toLowerCase().includes(search) ||
      item.itemColor.toLowerCase().includes(search) ||
      (item.brand && item.brand.toLowerCase().includes(search)) ||
      (item.place && item.place.toLowerCase().includes(search))
    );
  });

  return (
    <Container className="my-5">
      <h2 className="text-center mb-4">Lost Items</h2>

      {/* Search Bar */}
      <InputGroup className="mb-4">
        <Form.Control
          type="text"
          placeholder="Search by name, color, brand, or place..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <Button variant="primary">
          <Search />
        </Button>
      </InputGroup>

      {loading && (
        <div className="text-center">
          <Spinner animation="border" variant="primary" />
          <p>Loading lost items...</p>
        </div>
      )}

      {!loading && filteredItems.length === 0 && (
        <Alert variant="info" className="text-center">
          No lost items match your search.
        </Alert>
      )}

      <Row>
        {filteredItems.map((item) => (
          <Col key={item.id} md={4} className="mb-4">
            <Card className="shadow-sm h-100">
              {item.image ? (
                <Card.Img
                  variant="top"
                  src={item.image}
                  alt={item.itemName}
                  style={{ height: "200px", objectFit: "cover" }}
                />
              ) : (
                <div
                  style={{
                    height: "200px",
                    background: "#f0f0f0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#888",
                    fontSize: "14px",
                  }}
                >
                  No Image Uploaded
                </div>
              )}
              <Card.Body>
                <Card.Title>{item.itemName}</Card.Title>
                <Card.Text>
                  <strong>Color:</strong> {item.itemColor} <br />
                  <strong>Brand:</strong> {item.brand || "N/A"} <br />
                  <strong>Place Lost:</strong> {item.place || "Unknown"} <br />
                  <strong>Time:</strong>{" "}
                  {item.time
                    ? new Date(item.time).toLocaleString()
                    : "Not provided"}
                </Card.Text>
              </Card.Body>
              <Card.Footer>
                <small className="text-muted">
                  Reported by {item.name} ({item.course}, {item.department}) <br />
                  📞 {item.mobile} | ✉️ {item.email}
                </small>
              </Card.Footer>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default LostItems;

