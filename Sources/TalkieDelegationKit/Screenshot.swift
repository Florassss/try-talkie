import Foundation

/// A visual reference for one invocation. Kept separate from Codable jobs and briefs.
public struct Screenshot: Sendable {
    let data: Data
    let format: String

    /// Identify the image format from its header, independent of the filename.
    public init(data: Data) throws {
        if data.starts(with: [0x89, 0x50, 0x4E, 0x47, 13, 10, 26, 10]) {
            format = "png"
        } else if data.starts(with: [0xFF, 0xD8, 0xFF]) {
            format = "jpeg"
        } else {
            throw CocoaError(.fileReadCorruptFile, userInfo: [
                NSLocalizedDescriptionKey: "Expected a PNG or JPEG screenshot."
            ])
        }
        self.data = data
    }
}

extension AgentCommands {
    static func claudeInput(prompt: String, screenshots: [Screenshot]) throws -> Data {
        guard !screenshots.isEmpty else { return Data(prompt.utf8) }
        var content: [[String: Any]] = screenshots.map { image in
            ["type": "image", "source": [
                "type": "base64", "media_type": "image/\(image.format)", "data": image.data.base64EncodedString()
            ]]
        }
        content.append(["type": "text", "text": prompt])
        let envelope: [String: Any] = ["type": "user", "message": ["role": "user", "content": content]]
        var input = try JSONSerialization.data(withJSONObject: envelope, options: .withoutEscapingSlashes)
        input.append(0x0A)
        return input
    }

    static func writeCodexImages(_ screenshots: [Screenshot], in directory: URL) throws -> [String] {
        try screenshots.enumerated().map { index, image in
            let file = directory.appendingPathComponent("reference-\(index + 1).\(image.format)")
            try image.data.write(to: file, options: .withoutOverwriting)
            return file.path
        }
    }
}
