import { useState } from "react";
import Modal from "../../ui/Modal";

function ProductsFilteredRow({ item, onDelete }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mb-2 flex justify-between items-center text-sm lg:text-lg gap-x-4">
      <div className="text-gray-700">
        <span>{item.title}</span>
      </div>
      <div className="flex justify-center items-center gap-x-2">
        <span className="text-gray-700">
          {new Date(item.createdAt).toLocaleDateString("fa-IR")}
        </span>
        <span className="border border-gray-700 rounded-xl px-3 text-gray-700">
          {item.prodCategory}
        </span>
        <span className="flex items-center justify-center border border-gray-700 w-8 h-8 rounded-full p-2 text-gray-700 bg-gray-300">
          {item.quantity}
        </span>
        <div>
          <Modal open={isOpen} onOpen={setIsOpen} title="Delete Product">
            <div className="flex flex-col justify-center text-gray-500 gap-4">
              <span className="text-center">
                Are You Sure Delete "{item.title}" Product?
              </span>
              <div className="flex justify-between gap-2">
                <button
                  className="flex-1 border border-gray-500 rounded-xl"
                  onClick={() => onDelete(item.id)}
                >
                  yes
                </button>
                <button
                  className="flex-1 border border-gray-500 rounded-xl"
                  onClick={() => setIsOpen(false)}
                >
                  cancel
                </button>
              </div>
            </div>
          </Modal>
          <button
            onClick={() => setIsOpen(true)}
            className="border border-error rounded-xl px-3 text-error cursor-pointer relative"
          >
            delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductsFilteredRow;
