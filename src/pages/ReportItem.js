// src/pages/ReportItem.js
import React, { useState } from "react";
import { Tabs, Tab, Form, Button, Container, Row, Col, Alert } from "react-bootstrap";

const ReportItem = () => {
  const [key, setKey] = useState("lost");
  const [lostData, setLostData] = useState(initialFormData());
  const [foundData, setFoundData] = useState(initialFormData());
  const [message, setMessage] = useState("");

  function initialFormData() {
    return {
      itemName: "",
      itemColor: "",
      place: "",
      time: "",
      brand: "",
      name: "",
      mobile: "",
      year: "",
      department: "",
      course: "",
      gender: "",
      email: "",
      image: "", // NEW field for uploaded image (Base64)
    };
  }

  // Handle input changes
  const handleLostChange = (e) => setLostData({ ...lostData, [e.target.name]: e.target.value });
  const handleFoundChange = (e) => setFoundData({ ...foundData, [e.target.name]: e.target.value });

  // Handle image upload (convert to Base64)
  const handleImageUpload = (e, setData, data) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setData({ ...data, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  // Save report to localStorage
  const saveReport = (type, data) => {
    const existingReports = JSON.parse(localStorage.getItem("myReports")) || [];
    const newReport = {
      id: Date.now(),
      type,
      itemName: data.itemName,
      time: data.time || new Date().toISOString(),
      status: "Pending",
      ...data,
    };
    localStorage.setItem("myReports", JSON.stringify([newReport, ...existingReports]));
  };

  // Submit Lost Item
  const handleLostSubmit = (e) => {
    e.preventDefault();
    saveReport("Lost", lostData);
    setMessage("Lost item reported successfully!");
    setLostData(initialFormData());
  };

  // Submit Found Item
  const handleFoundSubmit = (e) => {
    e.preventDefault();
    saveReport("Found", foundData);
    setMessage("Found item reported successfully!");
    setFoundData(initialFormData());
  };

  const renderFormFields = (data, handleChange, handleUpload, setData) => (
    <>
      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Item Name</Form.Label>
            <Form.Control
              type="text"
              name="itemName"
              value={data.itemName}
              onChange={handleChange}
              required
            />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Item Color</Form.Label>
            <Form.Control
              type="text"
              name="itemColor"
              value={data.itemColor}
              onChange={handleChange}
              required
            />
          </Form.Group>
        </Col>
      </Row>

      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Place</Form.Label>
            <Form.Control
              type="text"
              name="place"
              value={data.place}
              onChange={handleChange}
            />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Time</Form.Label>
            <Form.Control
              type="datetime-local"
              name="time"
              value={data.time}
              onChange={handleChange}
              required
            />
          </Form.Group>
        </Col>
      </Row>

      <Form.Group className="mb-3">
        <Form.Label>Brand</Form.Label>
        <Form.Control
          type="text"
          name="brand"
          value={data.brand}
          onChange={handleChange}
        />
      </Form.Group>

      {/* Image Upload */}
      <Form.Group className="mb-3">
        <Form.Label>Upload Item Image</Form.Label>
        <Form.Control
          type="file"
          accept="image/*"
          onChange={(e) => handleUpload(e, setData, data)}
        />
        {data.image && (
          <div className="mt-3">
            <img
              src={data.image}
              alt="Uploaded preview"
              style={{ maxWidth: "200px", borderRadius: "8px" }}
            />
          </div>
        )}
      </Form.Group>

      <h4 className="mt-4">Your Contact Details</h4>

      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Your Name</Form.Label>
            <Form.Control
              type="text"
              name="name"
              value={data.name}
              onChange={handleChange}
              required
            />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Mobile Number</Form.Label>
            <Form.Control
              type="tel"
              name="mobile"
              value={data.mobile}
              onChange={handleChange}
              required
            />
          </Form.Group>
        </Col>
      </Row>

      <Row>
        <Col md={4}>
          <Form.Group className="mb-3">
            <Form.Label>Year</Form.Label>
            <Form.Control
              type="text"
              name="year"
              value={data.year}
              onChange={handleChange}
              required
            />
          </Form.Group>
        </Col>
        <Col md={4}>
          <Form.Group className="mb-3">
            <Form.Label>Department</Form.Label>
            <Form.Control
              type="text"
              name="department"
              value={data.department}
              onChange={handleChange}
              required
            />
          </Form.Group>
        </Col>
        <Col md={4}>
          <Form.Group className="mb-3">
            <Form.Label>Course</Form.Label>
            <Form.Select
              name="course"
              value={data.course}
              onChange={handleChange}
              required
            >
              <option value="">Select</option>
              <option value="UG">UG</option>
              <option value="PG">PG</option>
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>

      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Gender</Form.Label>
            <Form.Select
              name="gender"
              value={data.gender}
              onChange={handleChange}
              required
            >
              <option value="">Select</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </Form.Select>
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Email ID</Form.Label>
            <Form.Control
              type="email"
              name="email"
              value={data.email}
              onChange={handleChange}
              required
            />
          </Form.Group>
        </Col>
      </Row>
    </>
  );

  return (
    <Container className="my-5">
      <h2 className="text-center mb-4">Report Item</h2>
      <p className="text-center text-muted">
        Use the tabs below to report a lost or found item.
      </p>

      {message && (
        <Alert variant="success" onClose={() => setMessage("")} dismissible>
          {message}
        </Alert>
      )}

      <Tabs activeKey={key} onSelect={(k) => setKey(k)} className="mb-4" justify>
        <Tab eventKey="lost" title="Report Lost Item">
          <Form onSubmit={handleLostSubmit}>
            {renderFormFields(lostData, handleLostChange, handleImageUpload, setLostData)}
            <div className="text-center">
              <Button type="submit" variant="primary" className="px-5">
                Submit Lost Item
              </Button>
            </div>
          </Form>
        </Tab>

        <Tab eventKey="found" title="Report Found Item">
          <Form onSubmit={handleFoundSubmit}>
            {renderFormFields(foundData, handleFoundChange, handleImageUpload, setFoundData)}
            <div className="text-center">
              <Button type="submit" variant="success" className="px-5">
                Submit Found Item
              </Button>
            </div>
          </Form>
        </Tab>
      </Tabs>
    </Container>
  );
};

export default ReportItem;

