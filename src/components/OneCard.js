import React from "react";
import Card from "react-bootstrap/Card";

function OneCard({ user }) {
  return (
    <div className="OneCard">
      <Card style={{ width: "18rem" }}>
        <Card.Body>
          <Card.Title>{user.username}</Card.Title>
          <Card.Subtitle className="mb-2 text-muted">
          {user.name}
          </Card.Subtitle>
          <Card.Text>
            Company : {user.company.name} <br />
            Phone : {user.phone} <br />
          </Card.Text>
          <Card.Link href={`https://${user.website}`} target="_blank" rel="noreferrer">
            Website
          </Card.Link>
          <Card.Link href={`mailto:${user.email}`}>E-mail</Card.Link>
        </Card.Body>
      </Card>
    </div>
  );
}

export default OneCard;
