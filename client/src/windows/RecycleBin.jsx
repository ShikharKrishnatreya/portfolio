import Icon from "../components/Icon.jsx";

export default function RecycleBin() {
  return (
    <div className="bin">
      <Icon name="bin" size={80} />
      <b>Recycle Bin is empty</b>
      <p className="muted">No bugs left behind.</p>
    </div>
  );
}
