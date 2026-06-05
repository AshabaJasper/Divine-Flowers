/**
 * Verified Unsplash photo IDs (images.unsplash.com returns 200).
 * Use unsplashUrl(id, width) when adding or updating demo photography.
 */
(function (global) {
  const PHOTOS = {
    meadow: "1465146344425-f00d5f5c8f07",
    yellowBouquet: "1490750967868-88aa4486c946",
    gardenPlanting: "1606041008023-472dfb5e530f",
    floralTablescape: "1526047932273-341f2a7631f9",
    weddingFlorals: "1519225421980-715cb0215aed",
    gardenPath: "1558904541-efa843a96f01",
    floristHands: "1516205651411-aef33a44f7c2",
    courtyardGarden: "1470509037663-253afd7f0f51",
    orchidBloom: "1731960394694-45a7ca86bf9f",
    cherryBlossom: "1712766671299-4339f34ec97c",
    vaseBouquet: "1471899236350-e3016bf1e69e",
    pinkRoses: "1525310072745-f49212b5ac6d",
    purpleFlorals: "1538998073820-4dfa76300194",
    gardenCare: "1582794543139-8ac9cb0f7b11",
    plantingHands: "1602615576820-ea14cf3e476a",
    studioFlorals: "1613539246066-78db6ec4ff0f",
    wildflowerField: "1578662996442-48f60103fc96",
    roseCloseup: "1523224042829-4731dd15a3bb",
    softBouquet: "1533038590840-1cde6e668a91",
    eventTable: "1527061011665-3652c757a4d4",
    greenhouse: "1520763185298-1b434c919102",
    tropicalBloom: "1670529776180-60e4132ab90c",
    gardenDetail: "1676944568467-7027ea31596d",
    floralArch: "1712590392118-bed6731df897",
    peonyBed: "1763438725277-abd47fcce497",
    springGarden: "1632593292139-d762208d7cdb",
    pastelFlorals: "1581397089522-393c289f0d4b",
  };

  function unsplashUrl(photoId, width, quality) {
    const w = width || 1200;
    const q = quality || 82;
    return (
      "https://images.unsplash.com/photo-" +
      photoId +
      "?auto=format&fit=crop&w=" +
      w +
      "&q=" +
      q
    );
  }

  global.DivineImages = {
    photos: PHOTOS,
    url: unsplashUrl,
  };
})(typeof window !== "undefined" ? window : globalThis);
