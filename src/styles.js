import styled from 'styled-components';

export const Container = styled.div`
	width: 100vw;
	height: 100vh;
	background: #b3d8f7;
	display: flex;
	align-items: center;
	justify-content: center;
`;

export const Content = styled.div`
	background: #fff;
	width: 370px;
	border-radius: 16px;
	box-shadow: 0 0 16px rgba(0,0,0,0.15);
	padding: 24px 16px 16px 16px;
	display: flex;
	flex-direction: column;
	gap: 12px;
`;

export const Row = styled.div`
	display: flex;
	flex-direction: row;
	gap: 12px;
	margin-bottom: 10px;
	width: 100%;
`;
