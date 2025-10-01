import styled from 'styled-components';

export const InputContainer = styled.div`
    width: 100%;
    height: 60px;
    background-color: #e3f0ff;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    margin-bottom: 12px;

    input {
        width: 100%;
        height: 60px;
        background: transparent;
        border: none;
        outline: none;
        text-align: right;
        padding: 0 16px;
        font-size: 2rem;
        font-family: 'Roboto', Arial, sans-serif;
        color: #222;
        font-weight: bold;
    }
`