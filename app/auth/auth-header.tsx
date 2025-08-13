import { Image } from "@mantine/core";

export default function AuthHeader() {
  return (
    <div className="flex-1">
      <div className="flex items-center justify-center h-16 px-4 sm:px-6 lg:px-8">
        <Image src="/logo.png" alt="Logo" width={100} />
      </div>
    </div>
  )
}
