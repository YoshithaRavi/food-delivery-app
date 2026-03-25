import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, ChefHat, Bike } from 'lucide-react';
import './Success.css';

const orderStatusSteps = [
  { status: "Preparing", delay: 0 },
  { status: "Out for Delivery", delay: 5000 },
  { status: "Delivered", delay: 10000 }
];

const Success = () => {
  const [status, setStatus] = useState(orderStatusSteps[0].status);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  // Scroll to top on mount and start timers
  useEffect(() => {
    window.scrollTo(0, 0);

    const timers = orderStatusSteps.map((step, index) => {
      return setTimeout(() => {
        setStatus(step.status);
        setCurrentStepIndex(index);
      }, step.delay);
    });

    return () => {
      timers.forEach(timer => clearTimeout(timer));
    };
  }, []);

  const getStatusIcon = () => {
    switch (status) {
      case 'Preparing':
        return <ChefHat size={48} className="status-icon preparing" />;
      case 'Out for Delivery':
        return <Bike size={48} className="status-icon delivering" />;
      case 'Delivered':
        return <CheckCircle size={48} className="status-icon delivered" />;
      default:
        return <CheckCircle size={48} className="status-icon delivered" />;
    }
  };

  const getStatusMessage = () => {
    switch (status) {
      case 'Preparing':
        return "Your delicious food is being prepared by our chefs.";
      case 'Out for Delivery':
        return "Your food is on the way! Watch out for our delivery partner.";
      case 'Delivered':
        return "Your order has been delivered. Enjoy your meal!";
      default:
        return "Thank you for your order.";
    }
  };

  return (
    <div className="success-page page-enter-active">
      <div className="container py-8 cart-empty">
        
        <div className="order-tracker">
          <div className="tracker-animation">
            {getStatusIcon()}
          </div>
          <h2 className={`status-text state-${status.replace(/\\s+/g, '-').toLowerCase()}`}>
            {status}
          </h2>
        </div>

        <h1 className="page-title mb-4">Order Placed Successfully!</h1>
        <p className="empty-desc status-message">
          {getStatusMessage()}
        </p>

        <div className="tracking-timeline">
          {orderStatusSteps.map((step, index) => (
            <React.Fragment key={step.status}>
              <div className={`timeline-step ${index <= currentStepIndex ? 'active' : ''}`}>
                 <div className="step-dot"></div>
                 <span>{step.status}</span>
              </div>
              {index < orderStatusSteps.length - 1 && (
                <div className={`timeline-line ${index < currentStepIndex ? 'filled' : ''}`}></div>
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="mt-8 flex justify-center gap-4">
          <Link to="/orders" className="btn btn-outline">
            View Orders
          </Link>
          <Link to="/" className="btn btn-primary">
            Return to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Success;
