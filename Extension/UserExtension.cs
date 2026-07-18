using System;
using System.Collections.Generic;
using System.Linq;
using System.Security.Claims;
using System.Threading.Tasks;

namespace RegionServices.Extension


{


    public static class UserExtension
    {
        public static String GetEmail(this ClaimsPrincipal User0)
        {
            var claim0 = User0.Claims.SingleOrDefault(s => s.Type == ClaimTypes.Email);
            var currentClaims = User0.Claims.Select(c => $"{c.Type}: {c.Value}").ToList();

            if (claim0 == null)
                throw new Exception("Email claim not founda.");



            return claim0.Value;
        }

    }

}

