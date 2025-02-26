import { useNavigate } from "react-router-dom";
import styled from 'styled-components';

const NotFoundContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: calc(100vh - 6.4vh);
  background: linear-gradient(to bottom, #1a1b1e, #2d2e32);
  color: #ffffff;
  padding: 4vh 2vh;
`;

const NotFoundTitle = styled.h1`
  font-size: 6vh;
  color: #ffffff;
  margin-bottom: 2.4vh;
  font-weight: 700;
  letter-spacing: -0.5px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
`;

const NotFoundMessage = styled.p`
  font-size: 1.3vh;
  color: #a0aec0;
  margin-bottom: 3.2vh;
  text-align: center;
  line-height: 1.6;
  max-width: 60vh;
`;

const GoHomeButton = styled.button`
  background: linear-gradient(135deg, #64ffda, #48bb78);
  color: #1a1b1e;
  padding: 1.6vh 3.2vh;
  border: none;
  border-radius: 50px;
  cursor: pointer;
  font-size: 1.2vh;
  font-weight: 600;
  transition: all 0.3s ease;
  box-shadow: 0 0.4vh 1.5vh rgba(100, 255, 218, 0.3);

  &:hover {
    transform: translateY(-0.2vh);
    box-shadow: 0 0.6vh 2vh rgba(100, 255, 218, 0.4);
    background: linear-gradient(135deg, #48bb78, #38a169);
  }

  &:active {
    transform: translateY(0.1vh);
  }
`;

const NotFound = () => {
    const navigate = useNavigate();
    return (
        <NotFoundContainer>
            <NotFoundTitle>404</NotFoundTitle>
            <NotFoundMessage>Oops! The page you're looking for doesn't exist.</NotFoundMessage>
            <NotFoundMessage>Please login to continue your learning journey.</NotFoundMessage>
            <GoHomeButton onClick={() => navigate('/')}>Return Home</GoHomeButton>
        </NotFoundContainer>
    )
}

export default NotFound;