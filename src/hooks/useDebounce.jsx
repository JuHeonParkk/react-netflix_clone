import { useState, useEffect } from "react";

export const useDebounce = (value, delay) => {
  const [debounceValue, setDebounceValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebounceValue(value);
    }, delay);

    return () => {
      clearTimeout(handler); // setTimeout이 실행되기 전에 value가 바뀌면 이전 타이머를 클리어
    };
  }, [value, delay]); // value나 delay가 바뀔 때마다 실행

  return debounceValue;
};
