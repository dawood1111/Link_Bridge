using System.Text.Json;
using System.Text.Json.Serialization;

namespace RegionServices.Model
{
    // Decides what the API shows about a user. Everything else in the record,
    // such as the password hash and the security stamps, stays on the server.
    public class UserJsonConverter : JsonConverter<User>
    {
        public override void Write(Utf8JsonWriter writer, User user, JsonSerializerOptions options)
        {
            writer.WriteStartObject();
            writer.WriteString("id", user.Id);
            writer.WriteString("userName", user.UserName);
            writer.WriteString("email", user.Email);
            writer.WriteString("phoneNumber", user.PhoneNumber);
            writer.WriteString("role", user.Role);
            writer.WriteEndObject();
        }

        // Requests use the DTO classes, so a user record is never read from JSON.
        public override User Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
        {
            throw new NotSupportedException("Use a DTO to receive user data.");
        }
    }
}
