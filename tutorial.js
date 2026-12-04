const guideIds = new Set(["ipass","line","easy","jko","px","icash"]);
const guideId = location.hash.slice(1);
if (guideIds.has(guideId)) location.replace("tutorial/" + guideId + ".html");
