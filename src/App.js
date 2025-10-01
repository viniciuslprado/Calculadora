
import Input from './components/Input/indexInput';
import Button from './components/Button/indexButton';
import { Container, Content, Row } from './styles';

const App = () => {
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState('');

  // Limpa tudo
  const handleOnClear = () => {
    setExpression('');
    setResult('');
  };

  // Adiciona número, operador ou parêntese à expressão
  const handleAdd = (value) => {
    // Evita dois operadores seguidos
    const ops = ['+', '-', '*', '/', '.'];
    if (
      ops.includes(value) &&
      (expression === '' || ops.includes(expression.slice(-1)))
    ) {
      return;
    }
    // Troca x por *
    let val = value === 'x' ? '*' : value;
    // Troca vírgula por ponto
    if (val === ',') val = '.';
    setExpression((prev) => prev + val);
    setResult('');
  };

  // Avalia a expressão
  const handleEquals = () => {
    if (!expression) return;
    try {
      // eslint-disable-next-line no-eval
      // Substitui vírgula por ponto para decimais
      // Substitui x por *
      // Remove operadores inválidos no final
      let exp = expression.replace(/,/g, '.').replace(/x/g, '*');
      exp = exp.replace(/([+\-*/.])$/, '');
      // Avalia
      // eslint-disable-next-line no-eval
      const evalResult = eval(exp);
      setResult(evalResult);
    } catch {
      setResult('Erro');
    }
  };

  // Renderiza display: expressão acima, resultado abaixo
  const displayValue = result !== '' ? result : expression || '0';

  return (
    <Container>
      <Content>
        <Input value={displayValue} />
        <Row>
          <Button label="C" onClick={handleOnClear} color="#ff9800" />
          <Button label="(" onClick={() => handleAdd('(')} color="#1976d2" />
          <Button label=")" onClick={() => handleAdd(')')} color="#1976d2" />
          <Button label="x" onClick={() => handleAdd('x')} color="#1976d2" />
        </Row>
        <Row>
          <Button label="7" onClick={() => handleAdd('7')} color="#2196f3" />
          <Button label="8" onClick={() => handleAdd('8')} color="#2196f3" />
          <Button label="9" onClick={() => handleAdd('9')} color="#2196f3" />
          <Button label="/" onClick={() => handleAdd('/')} color="#1976d2" />
        </Row>
        <Row>
          <Button label="4" onClick={() => handleAdd('4')} color="#2196f3" />
          <Button label="5" onClick={() => handleAdd('5')} color="#2196f3" />
          <Button label="6" onClick={() => handleAdd('6')} color="#2196f3" />
          <Button label="-" onClick={() => handleAdd('-')} color="#1976d2" />
        </Row>
        <Row>
          <Button label="1" onClick={() => handleAdd('1')} color="#2196f3" />
          <Button label="2" onClick={() => handleAdd('2')} color="#2196f3" />
          <Button label="3" onClick={() => handleAdd('3')} color="#2196f3" />
          <Button label="+" onClick={() => handleAdd('+')} color="#1976d2" />
        </Row>
        <Row>
          <Button label="0" onClick={() => handleAdd('0')} color="#2196f3" />
          <Button label="," onClick={() => handleAdd(',')} color="#2196f3" />
          <Button label="=" onClick={handleEquals} color="#f5f5f5" fontColor="#222" style={{ flex: 2 }} />
        </Row>
      </Content>
    </Container>
  );
};

export default App;