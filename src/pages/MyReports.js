import React, { useEffect, useState } from "react";
import { Container, Table, Alert } from "react-bootstrap";

const MyReports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load reports from localStorage
    setTimeout(() => {
      const storedReports = JSON.parse(localStorage.getItem("myReports")) || [];
      setReports(storedReports);
      setLoading(false);
    }, 500); // small delay to show loading state
  }, []);

  return (
    <Container className="my-5">
      <h2 className="mb-4 text-center">My Reports</h2>

      {loading && <p>Loading your reports...</p>}

      {!loading && reports.length === 0 && (
        <Alert variant="info">You have not submitted any reports yet.</Alert>
      )}

      {!loading && reports.length > 0 && (
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>#</th>
              <th>Type</th>
              <th>Item Name</th>
              <th>Date Reported</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {reports.map(({ id, type, itemName, time }, index) => (
              <tr key={id}>
                <td>{index + 1}</td>
                <td>{type}</td>
                <td>{itemName}</td>
                <td>{time ? new Date(time).toLocaleDateString() : "N/A"}</td>
                <td>Pending</td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Container>
  );
};

export default MyReports;
