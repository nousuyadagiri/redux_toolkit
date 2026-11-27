import { useDispatch, useSelector } from "react-redux";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { remove } from "../store/createSlice";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cartProducts = useSelector((state) => state.cart);

  const cards = cartProducts.map((product) => (
    <div className="col-md-12" key={product.id}>
      <Card className="h-100 p-0">
        <div className="text-center p-3">
          <Card.Img
            variant="top"
            src={product.image}
            style={{ width: "100px", height: "130px" }}
          />
        </div>
        <Card.Body>
          <Card.Title>{product.title}</Card.Title>
          <Card.Text>
            <strong>INR:</strong> ${product.price}
          </Card.Text>
        </Card.Body>
        <Card.Footer style={{ background: "white" }}>
          <Button variant="primary" onClick={() => handleRemove(product.id)}>
            Remove
          </Button>
        </Card.Footer>
      </Card>
    </div>
  ));

  const handleRemove = (id) => {
    dispatch(remove(id));
  };

  return (
    <>
      <div className="d-flex justify-content-around">
        <h1>Cart</h1>
        <Button onClick={() => navigate("/")} variant="secondary" className="btn-sm">
          return Product page
        </Button>
      </div>
      <div className="row">{cards}</div>
    </>
  );
};

export default Cart;
