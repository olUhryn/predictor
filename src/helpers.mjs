export const getText = (resopnse) => {
  return resopnse?.candidates[0].content.parts[0].text;
};
