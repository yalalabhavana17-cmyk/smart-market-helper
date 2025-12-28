import React, { useState } from "react";
import OrderCard from "./OrderCard";
import ChatWindow from "./ChatWindow";

function RequestList({ requests }) {
  const [selectedRequest, setSelectedRequest] = useState(null);

  return (
    <div>
      {requests.map((req, idx) => (
        <OrderCard key={idx} request={req} onSelect={() => setSelectedRequest(req)} />
      ))}

      {selectedRequest && <ChatWindow request={selectedRequest} />}
    </div>
  );
}

export default RequestList;

