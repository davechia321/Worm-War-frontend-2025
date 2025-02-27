import React, { useEffect } from "react";
import useNotification from "../hooks/useNotification";
import styled from "styled-components";

interface RowProps {
  isHeader?: boolean;
}

const Container = styled.div`
  margin-top: 6%;
  background: linear-gradient(145deg, #1e1e1e, #2a2a2a);
  color: #e0e0e0;
  padding: 20px;
  border-radius: 12px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
`;

const Row = styled.div<RowProps>`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  width: 100%;
  padding: 12px;
  border-bottom: 1px solid #555;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: ${props => props.isHeader ? 'transparent' : '#3a3a3a'};
  }
`;

const HeaderRow = styled(Row)`
  background: linear-gradient(145deg, #333, #444);
  border-radius: 8px 8px 0 0;
  margin-bottom: 10px;
  padding: 15px 12px;
`;

const Col = styled.div`
  text-align: center;
  padding: 8px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const HeaderCol = styled(Col)`
  font-weight: bold;
  color: #ffd700;
  font-size: 1.1em;
  text-transform: uppercase;
`;

const ContentWrapper = styled.div`
  & ${Row}:nth-child(even) {
    background-color: #2a2a2a;
  }
`;

const ContractPanel = () => {
  const { notifications, getAllNotifications } = useNotification();

  useEffect(() => {
    getAllNotifications();
  }, [getAllNotifications]);

  return (
    <Container>
      <HeaderRow isHeader>
        <HeaderCol>User</HeaderCol>
        <HeaderCol>Title</HeaderCol>
        <HeaderCol>Description</HeaderCol>
        <HeaderCol>Created</HeaderCol>
      </HeaderRow>

      <ContentWrapper>
        {notifications.map((notification: any, index: number) => (
          <Row key={index}>
            <Col>{notification?.user}</Col>
            <Col>{notification?.title}</Col>
            <Col>{notification?.description}</Col>
            <Col>{notification?.created}</Col>
          </Row>
        ))}
      </ContentWrapper>
    </Container>
  );
};

export default ContractPanel;