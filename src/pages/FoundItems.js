// src/pages/FoundItems.js
import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Alert, Spinner } from "react-bootstrap";

const FoundItems = () => {
  const [foundItems, setFoundItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const reports = JSON.parse(localStorage.getItem("myReports")) || [];
    const found = reports.filter((report) => report.type === "Found");
    setFoundItems(found);
    setLoading(false);
  }, []);

  return (
    <Container className="my-5">
      <h2 className="text-center mb-4">Found Items</h2>

      {loading && (
        <div className="text-center">
          <Spinner animation="border" variant="success" />
          <p>Loading found items...</p>
        </div>
      )}

      {!loading && foundItems.length === 0 && (
        <Alert variant="info" className="text-center">
          No found items reported yet.
        </Alert>
      )}

      <Row>
        {foundItems.map((item) => (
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
                  <strong>Place Found:</strong> {item.place || "Unknown"} <br />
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

export default FoundItems;
