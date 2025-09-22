import React from "react";

const CardItem = ({ title, description, category, date, location, image }) => {
  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 shadow-sm">
        {image && (
          <img
            src={image}
            className="card-img-top"
            alt={title}
            style={{ height: "200px", objectFit: "cover" }}
          />
        )}
        <div className="card-body">
          <h5 className="card-title">{title}</h5>
          <p className="card-text">{description}</p>
          <ul className="list-unstyled small">
            <li><strong>Category:</strong> {category}</li>
            <li><strong>Date:</strong> {date}</li>
            <li><strong>Location:</strong> {location}</li>
          </ul>
        </div>
        <div className="card-footer text-center">
          <button className="btn btn-primary btn-sm">Contact Owner</button>
        </div>
      </div>
    </div>
  );
};

export default CardItem;
