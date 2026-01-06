namespace PvApp100.Server
{
    public class Submission
    {
        public int Id { get; set; }

        public int AssignmentId { get; set; }

        public string AssignmentName { get; set; }

        public int UserId { get; set; }

        public string UserName { get; set; }

        public string FileName { get; set; }

        public byte[] FileContent { get; set; }

        public string ImageName { get; set; }

        public byte[] ImageContent { get; set; }

        public string Status { get; set; }

        public double Grade { get; set; }
    }
}
