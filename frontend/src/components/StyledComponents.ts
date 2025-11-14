import styled from 'styled-components';

/**
 * Styled components following design system principles.
 * Promotes consistency and reusability.
 */

export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

export const Card = styled.div`
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  padding: 24px;
  margin-bottom: 16px;
`;

export const Button = styled.button.withConfig({
  shouldForwardProp: (prop) => !['variant'].includes(prop),
})<{ variant?: 'primary' | 'secondary' | 'danger' }>`
  padding: 12px 24px;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;

  ${props => {
    switch (props.variant) {
      case 'primary':
        return `
          background-color: #007bff;
          color: white;
          &:hover { background-color: #0056b3; }
        `;
      case 'danger':
        return `
          background-color: #dc3545;
          color: white;
          &:hover { background-color: #c82333; }
        `;
      default:
        return `
          background-color: #f8f9fa;
          color: #333;
          border: 1px solid #ddd;
          &:hover { background-color: #e9ecef; }
        `;
    }
  }}

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const Input = styled.input`
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
  margin-bottom: 16px;
  
  &:focus {
    outline: none;
    border-color: #007bff;
    box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
  }
`;

export const TextArea = styled.textarea`
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
  margin-bottom: 16px;
  min-height: 100px;
  resize: vertical;
  
  &:focus {
    outline: none;
    border-color: #007bff;
    box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
  }
`;

export const Label = styled.label`
  display: block;
  font-weight: 500;
  margin-bottom: 8px;
  color: #333;
`;

export const ErrorMessage = styled.div`
  color: #dc3545;
  font-size: 14px;
  margin-bottom: 16px;
`;

export const SuccessMessage = styled.div`
  color: #28a745;
  font-size: 14px;
  margin-bottom: 16px;
`;

export const LoadingSpinner = styled.div`
  border: 3px solid #f3f3f3;
  border-top: 3px solid #007bff;
  border-radius: 50%;
  width: 24px;
  height: 24px;
  animation: spin 1s linear infinite;
  margin: 0 auto;

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

export const FlexRow = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
`;

export const FlexColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const Header = styled.header`
  background: white;
  border-bottom: 1px solid #e9ecef;
  padding: 16px 0;
  margin-bottom: 32px;
`;

export const Navigation = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const Logo = styled.h1`
  font-size: 24px;
  font-weight: 600;
  color: #007bff;
  margin: 0;
`;

export const TaskItem = styled.div.withConfig({
  shouldForwardProp: (prop) => !['completed'].includes(prop),
})<{ completed: boolean }>`
  padding: 16px;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  margin-bottom: 12px;
  background: ${props => props.completed ? '#f8f9fa' : 'white'};
  opacity: ${props => props.completed ? 0.7 : 1};
`;

export const TaskTitle = styled.h3.withConfig({
  shouldForwardProp: (prop) => !['completed'].includes(prop),
})<{ completed: boolean }>`
  margin: 0 0 8px 0;
  color: #333;
  text-decoration: ${props => props.completed ? 'line-through' : 'none'};
`;

export const TaskDescription = styled.p`
  margin: 0 0 12px 0;
  color: #666;
  line-height: 1.4;
`;

export const TaskMeta = styled.small`
  color: #999;
  font-size: 12px;
`;