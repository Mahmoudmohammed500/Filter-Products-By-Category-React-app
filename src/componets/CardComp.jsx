import { useState } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";

export default function CardComp({ product }) {
  const [slice, setslice] = useState(true);
  const MAX_LENGTH = 30;
  return (
    <>
      <Card className="card">
        <Card.Img variant="top" src={product.thumbnail} />
        <Card.Body>
          <Card.Title className="title">{product.title}</Card.Title>
          <Card.Text>
            {slice
              ? `${product.description.slice(0, MAX_LENGTH)}....`
              : product.description}
            {product.description.length > MAX_LENGTH && (
              <span onClick={() => setslice(!slice)}>
                {slice ? "Show more" : "Show Less"}
              </span>
            )}
          </Card.Text>
          <Card.Text className="Category">
            Category : {product.category}
          </Card.Text>
          <Card.Text className="price">{product.price}$</Card.Text>
          <Button className="btn" variant="primary">
            Buy
          </Button>
        </Card.Body>
      </Card>
    </>
  );
}
