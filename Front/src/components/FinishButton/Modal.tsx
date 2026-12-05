import { useContext } from 'react';
import {
  Backdrop,
  CloseButton,
  ItemDetails,
  ModalContainer,
  type ModalProps,
  CircleIcon,
  Total,
  TotalContainer,
  Confirm,
} from './style';
import { ItemsContext } from '../../context/items';
import type { CartItemType } from '../../protocols';

export default function Modal({ isOpen, onClose }: ModalProps) {
  const { selectedItems, total, setSelectedItems } = useContext(ItemsContext);
  if (!isOpen) return null;

  function SendRequest(items: CartItemType[]) {
    const messageLines = items.map(
      (item) =>
        `- ${item.quantity} ${item.name}: ${new Intl.NumberFormat('pt-BR', {
          style: 'currency',
          currency: 'BRL',
        }).format(item.price * item.quantity)}`,
    );

    messageLines.unshift('Olá, gostaria de fazer o pedido:');

    const message = `${messageLines.join('\n')}\nTotal: ${new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(total)}`;
    const phoneNumber = '5521999999999';
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, '_blank');
  }

  return (
    <Backdrop onClick={onClose}>
      <ModalContainer onClick={(e) => e.stopPropagation()}>
        <CloseButton onClick={onClose}>×</CloseButton>
        <p style={{ marginBottom: '25px' }}>Confirme seu pedido:</p>
        {selectedItems.map((item) => (
          <ItemDetails key={item.id}>
            <p>
              <CircleIcon></CircleIcon> {item.quantity}x {item.name}
            </p>
            <p>
              {new Intl.NumberFormat('pt-BR', {
                style: 'currency',
                currency: 'BRL',
              }).format(item.price * item.quantity)}
            </p>
          </ItemDetails>
        ))}
        <TotalContainer>
          <Total>
            Total:{' '}
            {new Intl.NumberFormat('pt-BR', {
              style: 'currency',
              currency: 'BRL',
            }).format(total)}
          </Total>
          <Confirm
            onClick={() => {
              SendRequest(selectedItems);
              onClose();
              setSelectedItems([]);
            }}
          >
            <p>Confirmar!</p>
          </Confirm>
        </TotalContainer>
      </ModalContainer>
    </Backdrop>
  );
}
