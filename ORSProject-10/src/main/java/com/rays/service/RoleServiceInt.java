package com.rays.service;

import com.rays.common.UserContext;
import com.rays.dto.RoleDTO;

public interface RoleServiceInt {

    public long add(RoleDTO dto, UserContext userContext);

    public void update(RoleDTO dto, UserContext userContext);

}