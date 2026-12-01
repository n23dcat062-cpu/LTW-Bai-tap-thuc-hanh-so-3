using System.ComponentModel.DataAnnotations;

namespace CareBeauty.API.DTOs
{
    public class LoginDto
    {
        [Required(ErrorMessage = "Email không được để trống")]
        [EmailAddress(ErrorMessage = "Email không hợp lệ")]
        [MaxLength(254)]
        public string Email { get; set; } = string.Empty;

        [Required(ErrorMessage = "Mật khẩu không được để trống")]
        [MaxLength(100)]
        public string Password { get; set; } = string.Empty;
    }
}
