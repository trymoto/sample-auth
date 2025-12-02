using System.Diagnostics;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.IdentityModel.Tokens;

namespace RollOwnAuthApp.Controllers;

[ApiController]
[Route("auth")]
public class AuthController : Controller
{
    [HttpPost("login")]
    [EnableRateLimiting("fixed")]
    public IActionResult Login([FromBody] LoginInputDto loginInputDto)
    {
        // hash incoming password, compare to encrypted DB version
        if (loginInputDto.Username == "admin" && loginInputDto.Password == "password")
        {
            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(Environment.GetEnvironmentVariable("JWT_SECRET") ?? throw new InvalidOperationException()));
            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var token = new JwtSecurityToken(
                claims: [new Claim(ClaimTypes.Name, loginInputDto.Username)],
                expires: DateTime.Now.AddMinutes(30),
                signingCredentials: creds
            );
            
            return Ok(new LoginResponseDto{ Token = new JwtSecurityTokenHandler().WriteToken(token) });
        }

        return Unauthorized();
    }

    [HttpGet("user")]
    [Authorize]
    [EnableCors("CorsPolicy")]
    public GetUserResponseDto GetUser()
    {
        Debug.Assert(User.Identity != null, "User.Identity != null");
        Debug.Assert(User.Identity.Name != null, "User.Identity.Name != null");

        return new GetUserResponseDto
        {
            Username = User.Identity.Name
        };
    }
}

public class LoginInputDto
{
    public required string Username { get; set; }
    public required string Password { get; set; }
}

public class LoginResponseDto
{
    public required string Token { get; set; }
}

public class GetUserResponseDto
{
    public required string Username { get; set; }
}