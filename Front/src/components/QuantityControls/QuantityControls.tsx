import { QuantityButton, QuantityControlsContainer, QuantityValue } from './style';

type QuantityControlsProps = {
  quantity: number;
  disabled?: boolean;
  onIncrease: () => void;
  onDecrease: () => void;
};

export default function QuantityControls({
  quantity,
  disabled = false,
  onIncrease,
  onDecrease,
}: QuantityControlsProps) {
  if (disabled) return null;

  if (quantity === 0) {
    return (
      <QuantityControlsContainer>
        <QuantityButton type="button" aria-label="Adicionar" onClick={onIncrease}>
          +
        </QuantityButton>
      </QuantityControlsContainer>
    );
  }

  return (
    <QuantityControlsContainer>
      <QuantityButton type="button" aria-label="Diminuir" onClick={onDecrease}>
        −
      </QuantityButton>
      <QuantityValue aria-label={`Quantidade ${quantity}`}>{quantity}</QuantityValue>
      <QuantityButton type="button" aria-label="Aumentar" onClick={onIncrease}>
        +
      </QuantityButton>
    </QuantityControlsContainer>
  );
}
