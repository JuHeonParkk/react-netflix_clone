import React, { useRef } from "react";
import styled from "styled-components";
import useOnClickOutside from "../../hooks/useOnClickOutside";

export default function MovieModal({
  title,
  name,
  backdrop_path,
  vote_average,
  overview,
  setModalOpen,
}) {
  // useRef
  const ref = useRef();
  useOnClickOutside(ref, () => setModalOpen(false));

  // 문자열 자르기
  const truncate = (str, n) => {
    return str?.length > n ? str.substr(0, n - 1) + "..." : str;
  };

  return (
    <Presentation role="presentation">
      <Wrapper>
        <Modal ref={ref}>
          <Close onClick={() => setModalOpen(false)}>X</Close>
          <ModalImage
            src={`https://image.tmdb.org/t/p/original/${backdrop_path}`}
            alt="modal_poster_img"
          />
          <ModalContent>
            <ModalTitle>{title ? title : name}</ModalTitle>
            <ModalOverview>⭐평점: {vote_average}</ModalOverview>
            <ModalOverview>{truncate(overview, 100)}</ModalOverview>
          </ModalContent>
        </Modal>
      </Wrapper>
    </Presentation>
  );
}

const Presentation = styled.div`
  position: absolute;
  z-index: 1000;
  @media screen and (max-height: 768px) {
    .wrapper-modal {
      align-items: unset;
      padding-top: 2rem;
    }
    .modal {
      overflow-y: scroll;
    }
  }
  @media screen and (max-width: 768px) {
    .modal_overview {
      font-size: 16px;
    }
    .modal_details {
      font-size: 16px;
    }
    .wrapper-modal {
      padding: 0;
    }
    .modal {
      overflow-y: scroll !important;
    }
  }
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: scale(0.5);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
`;

const Wrapper = styled.div`
  position: fixed;
  inset: 0; // top:0; right:0; bottom:0; left:0;
  background-color: rgb(0 0 0 /71%);
  display: flex;
  justify-content: center;
  align-items: center;
  -webkit-tap-highlight-color: transparent;
`;

const Modal = styled.div`
  position: relative;
  max-width: 800px;
  background: #111;
  overflow: hidden;
  border-radius: 8px;
  transition: all 400ms ease-in-out 2s;
  animation: fadeIn 400ms;
  box-shadow: 0px 3px 5px -1px rgba(0, 0, 0, 0.2),
    0px 5px 8px 0px rgba(0, 0, 0, 0.14), 0px 1px 14px 0px rgba(0, 0, 0, 0.12);
  -ms-overflow-style: none;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
    visibility: hidden;
  }
`;

const Close = styled.span`
  position: absolute;
  top: 20px;
  right: 20px;
  cursor: pointer;
  z-index: 100;
  color: #000;
  background-color: rgba(255, 255, 255, 0.8);
  border-radius: 50%;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const ModalImage = styled.img`
  width: 100%;
  height: auto;
`;

const ModalContent = styled.div`
  padding: 40px;
  color: #fff;
`;

const ModalTitle = styled.h2`
  font-size: 40px;
  padding: 0;
  margin: 16px 0;
`;

const ModalOverview = styled.p`
  font-size: 20px;
  line-height: 1.5;
`;
