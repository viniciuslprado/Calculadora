import styled from 'styled-components';

export const ButtonContainer = styled.button`
    height: 60px;
    border: none;
    border-radius: 12px;
    background-color: ${({ color }) => color || '#2196f3'};
    color: ${({ fontColor }) => fontColor || '#fff'};
    font-size: 22px;
    font-weight: bold;
    flex: 1;
    margin: 0;
    transition: background 0.2s, opacity 0.2s;
    box-shadow: 0 2px 4px rgba(0,0,0,0.08);
    cursor: pointer;

    &:hover {
        opacity: 0.85;
        filter: brightness(0.95);
    }
`