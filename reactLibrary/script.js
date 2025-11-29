function renderElement(element, container) {
  const newElement = document.createElement(element.type);
  //   newElement.setAttribute("href", element.props.href);
  //   newElement.setAttribute("target", element.props.target);
  for (const key in element.props) {
    newElement.setAttribute(key, element.props[key]);
  }
  newElement.textContent = element.children;
  container.appendChild(newElement);
}
const mainContainer = document.getElementById("root");
const reactElement = {
  type: "a",
  props: {
    href: "https://google.com",
    target: "_blank",
  },
  children: "click me to visit google",
};
renderElement(reactElement, mainContainer);
