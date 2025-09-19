import { Card, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { AddCart } from '../../Redux data/Slices/CartSlice';
import { setShowModal } from '../../Redux data/Slices/Auth';

export const ProductCard = (props) => {
  const { thumbnail, title, weight, price, id } = props.data;
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const auth = useSelector(state => state.auth);

  const handleProductDetail = (id) => {
    navigate(`/product/${id}`);
  };

  const handleCartAdd = (e, data) => {
    e.stopPropagation(); 

    if (!auth.user) {
      dispatch(setShowModal(true));
      return;
    }

    dispatch(AddCart(data)); 
  };

  return (
    <Card
      className="d-flex flex-column shadow-sm border-0 rounded-3 me-3"
      style={{ width: '180px', minHeight: '310px', backgroundColor: '#fff', cursor: 'pointer' }}
      onClick={() => handleProductDetail(id)}
    >
      <div className="text-muted small px-2 pt-2" style={{ fontSize: '0.75rem' }}>
        🕒 8 MINS
      </div>

      <div className="border-0 bg-transparent px-3 pt-2 text-start">
        <div
          className="bg-white d-flex align-items-center justify-content-center mb-2"
          style={{
            height: '100px',
            borderRadius: '8px',
            overflow: 'hidden',
          }}
        >
          <img
            src={thumbnail}
            alt={title}
            style={{ maxHeight: '90px', objectFit: 'contain' }}
          />
        </div>

        <div className="fw-semibold text-dark" style={{ fontSize: '1rem', height: '42px', overflow: 'hidden' }}>
          {title}
        </div>

        <div className="text-muted small">{weight}g</div>

        <div className="d-flex align-items-center justify-content-between mt-2 px-0">
          <div className="fw-bold">₹{price}</div>
          <Button
            variant="success"
            size="sm"
            className="fw-semibold rounded"
            onClick={(e) => handleCartAdd(e, props.data)}
          >
            ADD
          </Button>
        </div>
      </div>
    </Card>
  );
};