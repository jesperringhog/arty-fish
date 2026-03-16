export const getAnswer = async (name: string) => {
  try {
    const response = await fetch("http://localhost:3000/" +name);

    if (!response.ok) throw Error(`${response.status}`);

    return response.json();
  } catch (error) {
    console.error(error);
  }
};
