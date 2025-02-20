import React, { useEffect } from "react";
import useNotification from "../hooks/useNotification";
import styled from "styled-components";

const Container = styled.div`
  margin-top : 6%;
  background: linear-gradient(145deg, #1e1e1e, #2a2a2a);
  color: #e0e0e0;
  padding: 20px;
  border-radius: 12px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
`;

const PanelHeader = styled.div`
  display: flex;
  border-bottom: 2px solid #444;
  padding-bottom: 10px;
  background: linear-gradient(145deg, #333, #444);
  border-radius: 8px 8px 0 0;
`;

const PanelRow = styled.div`
  display: flex;
  padding: 12px 0;
  border-bottom: 1px solid #555;
  transition: background-color 0.3s ease;

  &:nth-child(even) {
    background-color: #2a2a2a;
  }

  &:hover {
    background-color: #3a3a3a;
  }
`;

const PanelCell = styled.div`
  width: 20%;
  text-align: center;
  padding: 8px;
  box-sizing: border-box;
`;

const HeaderCell = styled(PanelCell)`
  font-weight: bold;
  background: linear-gradient(145deg, #444, #555);
  color: #ffd700;
  border-radius: 8px 8px 0 0;
`;

const StatusCell = styled(PanelCell)<{ status: string }>`
  color: ${props => {
    switch (props.status) {
      case 'completed':
        return '#4caf50';
      case 'pending':
        return '#ff9800';
      case 'failed':
        return '#f44336';
      default:
        return '#e0e0e0';
    }
  }};
`;

const ContractPanel = () => {
  const { notifications, getAllNotifications } = useNotification();

  useEffect(() => {
    getAllNotifications();
  }, [getAllNotifications]);

  return (
    <Container>
      <PanelHeader>
        <HeaderCell>User</HeaderCell>
        <HeaderCell>Title</HeaderCell>
        <HeaderCell>Description</HeaderCell>
        <HeaderCell>Status</HeaderCell>
        <HeaderCell>Created</HeaderCell>
      </PanelHeader>

      <div>
        {notifications.map((notification: any, index: number) => (
          <PanelRow key={index}>
            <PanelCell>{notification?.user}</PanelCell>
            <PanelCell>{notification?.title}</PanelCell>
            <PanelCell>{notification?.description}</PanelCell>
            <StatusCell status={notification?.status}>{notification?.status}</StatusCell>
            <PanelCell>{notification?.created}</PanelCell>
          </PanelRow>
        ))}
      </div>
    </Container>
  );
};

export default ContractPanel;