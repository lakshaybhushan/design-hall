"use client";
import Image from "next/image";
import styles from "./page.module.css";
import { useRef } from "react";

const IMAGE_COUNT = 16;

export default function Index() {
  const rootRef = useRef(null);
  const steps = useRef(0);
  const currentIndex = useRef(0);
  const nbOfImages = useRef(0);
  const maxNumberOfImages = 8;

  const getImages = () =>
    Array.from(rootRef.current?.querySelectorAll("img") ?? []);

  const getCurrentImages = () => {
    const images = getImages();
    const visible = [];
    const indexOfFirst = currentIndex.current - nbOfImages.current;
    for (let i = indexOfFirst; i < currentIndex.current; i++) {
      let targetIndex = i;
      if (targetIndex < 0) targetIndex += images.length;
      if (images[targetIndex]) visible.push(images[targetIndex]);
    }
    return visible;
  };

  const setZIndex = () => {
    const images = getCurrentImages();
    for (let i = 0; i < images.length; i++) {
      images[i].style.zIndex = i;
    }
  };

  const removeImage = () => {
    const images = getCurrentImages();
    if (images[0]) images[0].style.display = "none";
    nbOfImages.current--;
  };

  const moveImage = (x, y) => {
    const currentImage = getImages()[currentIndex.current];
    if (!currentImage) return;
    currentImage.style.left = x + "px";
    currentImage.style.top = y + "px";
    currentImage.style.display = "block";
    currentIndex.current++;
    nbOfImages.current++;
    setZIndex();
  };

  const manageMouseMove = (e) => {
    const { clientX, clientY, movementX, movementY } = e;

    steps.current += Math.abs(movementX) + Math.abs(movementY);

    if (steps.current >= currentIndex.current * 150) {
      moveImage(clientX, clientY);

      if (nbOfImages.current == maxNumberOfImages) {
        removeImage();
      }
    }

    if (currentIndex.current == IMAGE_COUNT) {
      currentIndex.current = 0;
      steps.current = -150;
    }
  };

  return (
    <div
      ref={rootRef}
      onMouseMove={manageMouseMove}
      className={styles.main}>
      {Array.from({ length: IMAGE_COUNT }, (_, index) => (
        <Image
          key={index}
          src={`/images/${index}.jpg`}
          width={1000}
          height={1000}
          alt="designHall-Lakshay"
          priority={true}
        />
      ))}

      <h1 className="text-4xl mt-10 md:ml-10 z-[100000] font-medium select-none underline underline-offset-4 md:text-left text-center left-0 right-0 absolute">
        designHall<span className="text-[#53ffa3]">.</span>
      </h1>
      <p className="text-sm font-light select-none absolute bottom-0 right-0 left-0 text-center z-[100000] md:mb-10 mb-20">
        inspired by{" "}
        <a
          href="https://bridget.pictures/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#53ffa3]">
          bridget.pictures
        </a>
      </p>
      <p className="md:text-sm font-light absolute bottom-0 right-0 md:left-auto left-0 md:mr-10 text-center z-[100000] mb-10">
        ~{" "}
        <a
          href="https://lakshb.me/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#53ffa3]">
          lakshaybhushan
        </a>
      </p>
      <p className="text-sm font-light select-none absolute bottom-0 left-0 ml-10 text-center z-[100000] mb-10 md:block hidden">
        ~ {maxNumberOfImages + 8} images
      </p>

      <p className="md:hidden text-center mt-[30vh] mx-10">Sorry but this site requires mouse interaction so it can&apos;t be available on <span className="text-[#53ffa3] underline underline-offset-4">mobile devices</span></p>

    </div>
  );
}
