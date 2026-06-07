export default function SignLanguageVideo({ videoUrl }) {
  return (
    <video key={videoUrl} width="400" controls>
      <source src={videoUrl} type="video/mp4" />
    </video>
  );
}
