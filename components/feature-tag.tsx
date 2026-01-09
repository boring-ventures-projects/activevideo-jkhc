interface FeatureTagProps {
  text: string
}

export default function FeatureTag({ text }: FeatureTagProps) {
  return (
    <div className="inline-flex items-center px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-sm font-medium">
      {text}
    </div>
  )
}
