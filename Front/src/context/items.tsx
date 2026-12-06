import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { CartItemType, MenuItemType, MenuType } from '../protocols';
import { createEmptyMenu } from '../protocols';
import { productsService } from '../services';

interface ItemsContextProps {
  menu: MenuType;
  setMenu: React.Dispatch<React.SetStateAction<MenuType>>;
  selectedItems: CartItemType[];
  setSelectedItems: React.Dispatch<React.SetStateAction<CartItemType[]>>;
  selected: boolean;
  setSelected: React.Dispatch<React.SetStateAction<boolean>>;
  total: number;
  getQuantity: (productId: number) => number;
  increaseItem: (item: MenuItemType) => void;
  decreaseItem: (productId: number) => void;
}

function calculateTotal(items: CartItemType[]): number {
  return items.reduce((acc, item) => acc + Number(item.price) * item.quantity, 0);
}

export const ItemsContext = createContext<ItemsContextProps>({
  menu: { desserts: [], drinks: [], snacks: [] },
  setMenu: () => {},
  selectedItems: [],
  setSelectedItems: () => {},
  selected: false,
  setSelected: () => {},
  total: 0,
  getQuantity: () => 0,
  increaseItem: () => {},
  decreaseItem: () => {},
});

interface ItemsProviderProps {
  children: ReactNode;
}

export default function ItemsProvider({ children }: ItemsProviderProps) {
  const [menu, setMenu] = useState<MenuType>(createEmptyMenu<MenuItemType>());
  const [selectedItems, setSelectedItems] = useState<CartItemType[]>([]);
  const [selected, setSelected] = useState<boolean>(false);
  const total = useMemo(() => calculateTotal(selectedItems), [selectedItems]);

  const getQuantity = useCallback(
    (productId: number) =>
      selectedItems.find((item) => item.id === productId)?.quantity ?? 0,
    [selectedItems],
  );

  const increaseItem = useCallback((item: MenuItemType) => {
    setSelectedItems((prevItems) => {
      const existing = prevItems.find((selectedItem) => selectedItem.id === item.id);
      if (existing) {
        return prevItems.map((selectedItem) =>
          selectedItem.id === item.id
            ? { ...selectedItem, quantity: selectedItem.quantity + 1 }
            : selectedItem,
        );
      }
      return [...prevItems, { ...item, quantity: 1 }];
    });
  }, []);

  const decreaseItem = useCallback((productId: number) => {
    setSelectedItems((prevItems) => {
      const existing = prevItems.find((selectedItem) => selectedItem.id === productId);
      if (!existing) return prevItems;

      if (existing.quantity <= 1) {
        return prevItems.filter((selectedItem) => selectedItem.id !== productId);
      }

      return prevItems.map((selectedItem) =>
        selectedItem.id === productId
          ? { ...selectedItem, quantity: selectedItem.quantity - 1 }
          : selectedItem,
      );
    });
  }, []);

  useEffect(() => {
    setSelected(selectedItems.length > 0);
  }, [selectedItems]);

  useEffect(() => {
    let isMounted = true;

    async function loadMenu() {
      try {
        const menuFromApi = await productsService.getProducts();

        if (!isMounted) return;

        setMenu(menuFromApi);
      } catch (error) {
        if (!isMounted) return;

        console.error('Erro ao buscar produtos:', error);
      }
    }

    loadMenu();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <ItemsContext.Provider
      value={{
        menu,
        setMenu,
        selectedItems,
        setSelectedItems,
        selected,
        setSelected,
        total,
        getQuantity,
        increaseItem,
        decreaseItem,
      }}
    >
      {children}
    </ItemsContext.Provider>
  );
}
