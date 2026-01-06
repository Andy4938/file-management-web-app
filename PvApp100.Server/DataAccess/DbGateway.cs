using Microsoft.Data.SqlClient;
using System.Data;

namespace PvApp100.Server.DataAccess
{
    public class DbGateway
    {
        private readonly string connection = @"Data Source=DESKTOP-A2I0AGP\SQLEXPRESS;Initial Catalog=PvClass;Integrated Security=SSPI;Trusted_Connection=True;TrustServerCertificate=True;";
        // Replace Data Source above
        public List<T> GetFromDatabase<T>(string sqlCmd, Func<SqlDataReader, T> readOne) where T : class
        {
            var result = new List<T>();

            using var sqlConn = new SqlConnection(this.connection);
            sqlConn.Open();
            using var cmd = sqlConn.CreateCommand();
            cmd.CommandText = sqlCmd;
            using var reader = cmd.ExecuteReader();
            while (reader.Read())
            {
                result.Add(readOne(reader));
            }

            return result;
        }

        public int AddSubmission(string sqlCmd, Submission submission)
        {
            using var sqlConn = new SqlConnection(this.connection);
            sqlConn.Open();
            using var cmd = sqlConn.CreateCommand();
            cmd.CommandText = sqlCmd;

            cmd.Parameters.AddWithValue("@AssignmentId", submission.AssignmentId);
            cmd.Parameters.AddWithValue("@UserId", submission.UserId);
            cmd.Parameters.AddWithValue("@SubFileName", submission.FileName);
            cmd.Parameters.Add("@SubFileContent", SqlDbType.VarBinary, submission.FileContent.Length).Value = submission.FileContent;
            cmd.Parameters.AddWithValue("@ImageName", submission.ImageName);
            cmd.Parameters.Add("@ImageContent", SqlDbType.VarBinary, submission.ImageContent.Length).Value = submission.ImageContent;

            return Convert.ToInt32(cmd.ExecuteScalar());
        }

        public int AddFalcon(string sqlCmd, Falcon falcon)
        {
            using var sqlConn = new SqlConnection(this.connection);
            sqlConn.Open();
            using var cmd = sqlConn.CreateCommand();
            cmd.CommandText = sqlCmd;
            cmd.Parameters.AddWithValue("@Name", falcon.Name);
            cmd.Parameters.AddWithValue("@Role", 1);
            cmd.Parameters.AddWithValue("@StudentId", falcon.StudentId);
            cmd.Parameters.AddWithValue("@Email", falcon.Email);
            cmd.Parameters.AddWithValue("@UserPw", falcon.UserPw);
            

            return Convert.ToInt32(cmd.ExecuteScalar());
        }
        public void UpdateSubmission(string sqlCmd)
        {
            using var sqlConn = new SqlConnection(this.connection);
            sqlConn.Open();
            using var cmd = sqlConn.CreateCommand();
            cmd.CommandText = sqlCmd;
            cmd.ExecuteNonQuery();
        }
        public static Falcon ReadFalcon(SqlDataReader reader)
        {
            return new Falcon
            {
                Id = reader.GetInt32(0),
                Name = reader.GetString(1),
                Role = reader.GetInt16(2),
                StudentId = reader.GetString(3),
                Email = reader.GetString(4),
                UserPw = reader.GetString(5),
            };
        }

        public static Class ReadClass(SqlDataReader reader)
        {
            return new Class
            {
                Id = reader.GetInt16(0),
                Name = reader.GetString(1),
                TeacherId = reader.GetInt32(2),
                Code = reader.GetInt32(3)
            };
        }

        public static Assignment ReadAssignment(SqlDataReader reader)
        {
            return new Assignment
            {
                Id = reader.GetInt32(0),
                Name = reader.GetString(1),
                ClassName = reader.GetString(2),
                DueDate = reader.GetDateTime(3).ToShortDateString()
            };
        }

        public static Submission ReadSubmission(SqlDataReader reader)
        {
            var results = new Submission
            {
                Id = reader.GetInt32(0),
                AssignmentId = reader.GetInt32(1),
                AssignmentName = reader.GetString(2),
                UserId = reader.GetInt16(3),
                UserName = reader.GetString(4),
                FileName = reader.GetString(5),
                ImageName = reader.GetString(7),
            };

            if (!reader.IsDBNull(6))
            {
                var fileContentLen = reader.GetBytes(6, 0, null, 0, int.MaxValue);
                var fileContentBuffer = new byte[fileContentLen];
                reader.GetBytes(6, 0, fileContentBuffer, 0, fileContentBuffer.Length);
                results.FileContent = fileContentBuffer;
            }

            if (!reader.IsDBNull(8))
            {
                var imageContentLen = reader.GetBytes(8, 0, null, 0, int.MaxValue);
                var imageContentBuffer = new byte[imageContentLen];
                reader.GetBytes(8, 0, imageContentBuffer, 0, imageContentBuffer.Length);
                results.ImageContent = imageContentBuffer;
            }

            if (!reader.IsDBNull(9))
            {
                results.Status = reader.GetString(9);
            }

            if (!reader.IsDBNull(10))
            {
                results.Grade = reader.GetDouble(10);
            }

            return results;
        }
    }
}
