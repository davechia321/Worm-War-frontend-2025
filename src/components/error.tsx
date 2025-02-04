import React from 'react';
import styled, { keyframes } from 'styled-components';

interface ErrorPageProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  errorCode?: string | number;
}

const ErrorPage: React.FC<ErrorPageProps> = ({
  title = '404',
  message = 'Oops! Page not found',
  errorCode = '404',
  onRetry
}) => {
  return (
    <ErrorContainer>
      <GlowingBackground />
      <ContentWrapper>
        <ErrorCodeText>{errorCode}</ErrorCodeText>
        <ErrorTitle>{title}</ErrorTitle>
        <Divider />
        <ErrorDescription>{message}</ErrorDescription>
        <ButtonGroup>
          <HomeButton onClick={() => window.location.href = '/'}>
            Go Home
            <ButtonIcon>🏠</ButtonIcon>
          </HomeButton>
          {onRetry && (
            <RetryButton onClick={onRetry}>
              Try Again
              <ButtonIcon>↺</ButtonIcon>
            </RetryButton>
          )}
        </ButtonGroup>
      </ContentWrapper>
      <Particles>
        {[...Array(20)].map((_, i) => (
          <Particle key={i} delay={i * 0.3} />
        ))}
      </Particles>
    </ErrorContainer>
  );
};

const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
  100% { transform: translateY(0px); }
`;

const glow = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const particleFloat = keyframes`
  0% { transform: translate(0, 0) rotate(0deg); }
  100% { transform: translate(var(--translate-x), var(--translate-y)) rotate(360deg); }
`;

const ErrorContainer = styled.div`
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #1a1a1a;
  overflow: hidden;
  color: white;
`;

const GlowingBackground = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1, #f7d794);
  background-size: 400% 400%;
  animation: ${glow} 15s ease infinite;
  opacity: 0.15;
`;

const ContentWrapper = styled.div`
  position: relative;
  z-index: 1;
  text-align: center;
  padding: 2rem;
  animation: ${float} 6s ease-in-out infinite;
`;

const ErrorCodeText = styled.h1`
  font-size: 12rem;
  font-weight: 900;
  margin: 0;
  background: linear-gradient(45deg, #ff6b6b, #4ecdc4);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 2px 2px 30px rgba(255, 107, 107, 0.2);

  @media (max-width: 768px) {
    font-size: 8rem;
  }
`;

const ErrorTitle = styled.h2`
  font-size: 2.5rem;
  margin: 1rem 0;
  color: #ffffff;
  text-shadow: 0 0 10px rgba(255, 255, 255, 0.3);
`;

const Divider = styled.div`
  width: 60px;
  height: 4px;
  background: linear-gradient(90deg, #ff6b6b, #4ecdc4);
  margin: 2rem auto;
  border-radius: 2px;
`;

const ErrorDescription = styled.p`
  font-size: 1.2rem;
  color: #e0e0e0;
  margin-bottom: 2rem;
  max-width: 500px;
  margin: 0 auto 2rem;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-top: 2rem;
`;

const BaseButton = styled.button`
  padding: 1rem 2rem;
  font-size: 1.1rem;
  font-weight: 600;
  border: none;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
  }

  &:active {
    transform: translateY(-1px);
  }
`;

const HomeButton = styled(BaseButton)`
  background: linear-gradient(45deg, #ff6b6b, #ff8e8e);
  color: white;

  &:hover {
    background: linear-gradient(45deg, #ff8e8e, #ff6b6b);
  }
`;

const RetryButton = styled(BaseButton)`
  background: linear-gradient(45deg, #4ecdc4, #45b7d1);
  color: white;

  &:hover {
    background: linear-gradient(45deg, #45b7d1, #4ecdc4);
  }
`;

const ButtonIcon = styled.span`
  font-size: 1.2rem;
`;

const Particles = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
`;

const Particle = styled.div<{ delay: number }>`
  position: absolute;
  width: 10px;
  height: 10px;
  background: linear-gradient(45deg, #ff6b6b, #4ecdc4);
  border-radius: 50%;
  --translate-x: ${() => Math.random() * 200 - 100}px;
  --translate-y: ${() => Math.random() * 200 - 100}px;
  animation: ${particleFloat} 10s infinite linear;
  animation-delay: ${props => props.delay}s;
  opacity: 0.3;
`;

export default ErrorPage;
