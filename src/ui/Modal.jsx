import { XCircleIcon } from '@heroicons/react/24/solid';

function Modal({ open, onOpen, title, children }) {
  
  return (
    open && (
      <div className="backdrop backdrop-blur-xs text-xs lg:text-sm xl:text-lg" onClick={() => onOpen(false)}>
        <div
          className="modal lg:w-1/3"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="modal__header">
            <button onClick={() => onOpen(false)}>
              <XCircleIcon className="icon close" />
            </button>
            <h2 className="title">{title}</h2>
          </div>
          {children}
        </div>
      </div>
    )
  );
}

export default Modal;
