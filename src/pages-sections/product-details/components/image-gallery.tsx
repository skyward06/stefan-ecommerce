"use client";

import Image from "next/image";
import { Fragment, useCallback, useState, memo } from "react";
import { PreviewImage, ProductImageWrapper } from "../styles";

interface ImageGalleryProps {
  name: string;
  images: string[];
}

function ImageGallery({ name, images }: ImageGalleryProps) {
  const [currentImage, setCurrentImage] = useState(0);

  const handleImageChange = useCallback((value: number) => {
    setCurrentImage(value);
  }, []);

  if (!images || images.length === 0) {
    return (
      <ProductImageWrapper>
        <p className="warning">No images available</p>
      </ProductImageWrapper>
    );
  }

  return (
    <Fragment>
      <ProductImageWrapper>
        <Image
          fill
          priority
          src={images[currentImage]}
          sizes="(max-width: 768px) 100vw, 400px"
          alt={`${name} - Image ${currentImage + 1}`}
        />
      </ProductImageWrapper>

      {images.length > 1 && (
        <div className="preview-images">
          {images.map((url, ind) => (
            <PreviewImage
              key={`${url}-${ind}`}
              selected={currentImage === ind}
              onClick={() => handleImageChange(ind)}
            >
              <Image fill sizes="48px" src={url} alt={`${name} thumbnail ${ind + 1}`} />
            </PreviewImage>
          ))}
        </div>
      )}
    </Fragment>
  );
}

export default memo(ImageGallery);
