// src/components/OrderCard.js
import React from "react";

export default function OrderCard({ request, onSelect, showAccept, onAccept }) {
  return (
    <div className="card" onClick={onSelect} style={{ cursor: onSelect ? "pointer" : "default" }}>
      {request.imageBase64 && <img src={request.imageBase64} alt="" style={{width:"100%", height:150, objectFit:"cover", borderRadius:8}} />}
      <h3>{request.description}</h3>
      <p className="small">Market: {request.market}</p>
      <p className="small">Status: {request.status}</p>
      {showAccept && <button className="btn-primary" onClick={(e)=>{e.stopPropagation(); onAccept(request._id);}}>Accept</button>}
    </div>
  );
}



