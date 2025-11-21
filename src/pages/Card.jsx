import React from "react";

const Card = (props) => {
  const { title, features, rating, description, accuracy, category }=props || {}
  
  return (
    <>
    <div className="card shadow-sm h-100 border-3 border-info">
      <div className="card-body">
        <h5 className="card-title">{title}</h5>

        <p className="card-text mb-1 text-dark">
          <strong className="badge bg-dark text-white">Features:</strong> {features}
        </p>
        <p className="card-text mb-1">
          <strong style={{textDecoration:"underline"}}>Description:</strong> {description.slice(0,40)}.....
        </p>
        <p className="card-text mb-1">
          <strong className="badge bg-warning text-dark">Category:</strong> {category}
        </p>

        <p className="card-text mb-3">
          <strong>Accuracy:</strong> {accuracy}
        </p>
        <p className="badge bg-success">
          <strong>Rating:</strong> {rating} ⭐
        </p>
        <a href="#" className="btn btn-primary w-100" onClick={()=>{alert(`${title} Is Not Ready to Use`)}}>
          Click To Use
        </a>
      </div>
    </div>
    </>
  );
};

export default Card;
